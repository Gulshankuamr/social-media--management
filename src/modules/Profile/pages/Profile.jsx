import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { FiLock, FiSave, FiUser } from 'react-icons/fi'
import { AlertPopup, Button, Card, Input, PageHeader, PasswordInput, State, notify } from '@/shared/ui'
import { useAuth } from '@/auth/useAuth'
import { changeCustomerPassword, getCustomerProfile, updateCustomerProfile } from '@/auth/authService'
import { getApiErrorMessage } from '@/services/axiosInstance'
import { ROLES } from '@/constants/roleAccess'
import { formatDate } from '@/utils/formatDate'

const nameSchema = z.object({
  name: z.string().trim().min(2, 'Enter at least 2 characters'),
})

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(6, 'Minimum 6 characters'),
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })

export default function Profile() {
  const { user, updateUser } = useAuth()
  const queryClient = useQueryClient()
  const isCustomer = user?.role === ROLES.OWNER
  const [nameError, setNameError] = useState('')
  const [pwError, setPwError] = useState('')

  const profileQuery = useQuery({
    queryKey: ['customer-profile'],
    queryFn: getCustomerProfile,
    enabled: isCustomer,
  })

  const nameForm = useForm({
    resolver: zodResolver(nameSchema),
    defaultValues: { name: user?.name || '' },
  })

  const pwForm = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  })

  useEffect(() => {
    if (profileQuery.data?.name) {
      nameForm.reset({ name: profileQuery.data.name })
    }
  }, [profileQuery.data?.name, nameForm])

  const updateNameMutation = useMutation({
    mutationFn: updateCustomerProfile,
    onSuccess: (res, variables) => {
      setNameError('')
      updateUser({ name: res?.data?.name ?? variables.name })
      queryClient.invalidateQueries({ queryKey: ['customer-profile'] })
      notify.success(res.message)
    },
    onError: (err) => setNameError(getApiErrorMessage(err, 'Could not update profile')),
  })

  const changePwMutation = useMutation({
    mutationFn: changeCustomerPassword,
    onSuccess: (res) => {
      setPwError('')
      pwForm.reset()
      notify.success(res.message)
    },
    onError: (err) => setPwError(getApiErrorMessage(err, 'Could not change password')),
  })

  if (!isCustomer) {
    return (
      <>
        <PageHeader title="Profile" subtitle="Account details" />
        <Card title="Super Admin Account" subtitle="Customer profile endpoints apply only to customer accounts.">
          <div className="space-y-2 text-sm">
            <p><span className="text-muted">Name:</span> <span className="font-semibold text-text">{user?.name || 'Super Admin'}</span></p>
            {user?.email && <p><span className="text-muted">Email:</span> <span className="font-semibold text-text">{user.email}</span></p>}
            <p><span className="text-muted">Role:</span> <span className="font-semibold text-text">{user?.role}</span></p>
          </div>
        </Card>
      </>
    )
  }

  return (
    <>
      <PageHeader title="Profile" subtitle="View your details, update your name, or change your password" />
      <State query={{ ...profileQuery, data: profileQuery.data ? [profileQuery.data] : [] }} empty="Profile not found.">
        {profileQuery.data && (
          <div className="grid gap-5 lg:grid-cols-2">
            <Card title="Profile Details" subtitle="Update your display name">
              <form
                noValidate
                className="space-y-4"
                onSubmit={nameForm.handleSubmit((vals) => updateNameMutation.mutate({ name: vals.name }))}
              >
                {nameError && <AlertPopup variant="error" message={nameError} />}
                <Input
                  label="Full name"
                  leftIcon={FiUser}
                  required
                  error={nameForm.formState.errors.name?.message}
                  {...nameForm.register('name')}
                />
                <Input label="Email" value={profileQuery.data.email || ''} disabled readOnly />
                {profileQuery.data.createdAt && (
                  <p className="text-xs text-muted">
                    Member since <span className="font-medium text-text">{formatDate(profileQuery.data.createdAt)}</span>
                  </p>
                )}
                <Button type="submit" icon={FiSave} loading={updateNameMutation.isPending}>
                  Save name
                </Button>
              </form>
            </Card>

            <Card title="Change Password" subtitle="Keep your account secure">
              <form
                noValidate
                className="space-y-4"
                onSubmit={pwForm.handleSubmit((vals) =>
                  changePwMutation.mutate({
                    currentPassword: vals.currentPassword,
                    newPassword: vals.newPassword,
                  }),
                )}
              >
                {pwError && <AlertPopup variant="error" message={pwError} />}
                <PasswordInput
                  label="Current password"
                  autoComplete="current-password"
                  error={pwForm.formState.errors.currentPassword?.message}
                  {...pwForm.register('currentPassword')}
                />
                <PasswordInput
                  label="New password"
                  autoComplete="new-password"
                  error={pwForm.formState.errors.newPassword?.message}
                  {...pwForm.register('newPassword')}
                />
                <PasswordInput
                  label="Confirm new password"
                  autoComplete="new-password"
                  error={pwForm.formState.errors.confirmPassword?.message}
                  {...pwForm.register('confirmPassword')}
                />
                <Button type="submit" variant="secondary" icon={FiLock} loading={changePwMutation.isPending}>
                  Update password
                </Button>
              </form>
            </Card>
          </div>
        )}
      </State>
    </>
  )
}
