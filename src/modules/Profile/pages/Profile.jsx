import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { FiCalendar, FiLock, FiMail, FiSave, FiUser } from 'react-icons/fi'
import { AlertPopup, Avatar, Badge, Button, Card, Input, PageHeader, PasswordInput, State, notify } from '@/shared/ui'
import { useAuth } from '@/auth/useAuth'
import { changeCustomerPassword, getCustomerProfile, updateCustomerProfile } from '@/auth/authService'
import { handleFormError } from '@/utils/serverErrors'
import { ROLES } from '@/constants/roleAccess'
import { formatDate } from '@/utils/formatDate'

const nameSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
})

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(1, 'New password is required'),
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })

export default function Profile() {
  const { user, updateUser, logout } = useAuth()
  const navigate = useNavigate()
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

  const watchedName = (nameForm.watch('name') ?? '').trim()
  const savedName = (profileQuery.data?.name ?? user?.name ?? '').trim()
  const canSaveName = watchedName.length > 0 && watchedName !== savedName

  const updateNameMutation = useMutation({
    mutationFn: updateCustomerProfile,
    onSuccess: (res, variables) => {
      setNameError('')
      const updatedName = res?.data?.name ?? variables.name
      updateUser({ name: updatedName })
      nameForm.reset({ name: updatedName })
      queryClient.invalidateQueries({ queryKey: ['customer-profile'] })
      notify.success(res.message)
    },
    onError: (err) => handleFormError(err, nameForm.setError, setNameError, 'Could not update profile'),
  })

  const changePwMutation = useMutation({
    mutationFn: changeCustomerPassword,
    onSuccess: async (res) => {
      setPwError('')
      pwForm.reset()
      notify.success(res.message)
      await logout()
      navigate('/login', { replace: true })
    },
    onError: (err) => handleFormError(err, pwForm.setError, setPwError, 'Could not change password'),
  })

  if (!isCustomer) {
    return (
      <>
        <PageHeader title="Profile" subtitle="Account details" />
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <Card title="Super Admin Account" subtitle="Customer profile endpoints apply only to customer accounts.">
            <div className="flex flex-wrap items-center gap-4">
              <Avatar name={user?.name || 'Super Admin'} size="lg" className="!size-16 !text-xl" />
              <div className="space-y-1 text-sm">
                <p className="text-lg font-bold text-text">{user?.name || 'Super Admin'}</p>
                {user?.email && <p className="text-muted">{user.email}</p>}
                <Badge variant="primary">Super Admin</Badge>
              </div>
            </div>
          </Card>
        </motion.div>
      </>
    )
  }

  const profile = profileQuery.data
  const displayName = profile?.name || user?.name || 'Customer'
  const displayEmail = profile?.email || user?.email || ''

  return (
    <>
      <PageHeader title="Profile" subtitle="View your details, update your name, or change your password" />
      <State query={{ ...profileQuery, data: profile ? [profile] : [] }} empty="Profile not found.">
        {profile && (
          <div className="space-y-5">
            {/* Top summary profile card */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
              <Card>
                <div className="flex flex-wrap items-center gap-4">
                  <Avatar name={displayName} size="lg" className="!size-16 !text-xl shadow-md" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="truncate text-xl font-bold text-text">{displayName}</h2>
                      <Badge variant="primary" size="sm">Customer</Badge>
                    </div>
                    <p className="flex items-center gap-1.5 truncate text-sm text-muted">
                      <FiMail className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{displayEmail}</span>
                    </p>
                    {profile.createdAt && (
                      <p className="flex items-center gap-1.5 text-xs text-muted">
                        <FiCalendar className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>Member since <span className="font-medium text-text">{formatDate(profile.createdAt)}</span></span>
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Two equal-height cards with bottom-aligned buttons */}
            <div className="grid gap-5 lg:grid-cols-2">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.05 }} className="flex">
                <Card title="Profile details" subtitle="Update your display name" className="flex w-full flex-col">
                  <form
                    noValidate
                    className="flex flex-1 flex-col gap-4"
                    onSubmit={nameForm.handleSubmit((vals) => updateNameMutation.mutate({ name: vals.name }))}
                  >
                    {nameError && <AlertPopup variant="error" message={nameError} />}
                    <Input
                      label="Full name"
                      leftIcon={FiUser}
                      required
                      disabled={updateNameMutation.isPending}
                      error={nameForm.formState.errors.name?.message}
                      {...nameForm.register('name')}
                    />
                    <Input
                      label="Email"
                      leftIcon={FiLock}
                      hint="Email change nahi ho sakta"
                      value={displayEmail}
                      disabled
                      readOnly
                    />
                    <div className="mt-auto pt-2">
                      <Button
                        type="submit"
                        icon={FiSave}
                        loading={updateNameMutation.isPending}
                        disabled={!canSaveName}
                      >
                        Save name
                      </Button>
                    </div>
                  </form>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.1 }} className="flex">
                <Card title="Change password" subtitle="Keep your account secure" className="flex w-full flex-col">
                  <form
                    noValidate
                    className="flex flex-1 flex-col gap-4"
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
                      required
                      autoComplete="current-password"
                      disabled={changePwMutation.isPending}
                      error={pwForm.formState.errors.currentPassword?.message}
                      {...pwForm.register('currentPassword')}
                    />
                    <PasswordInput
                      label="New password"
                      required
                      autoComplete="new-password"
                      disabled={changePwMutation.isPending}
                      error={pwForm.formState.errors.newPassword?.message}
                      {...pwForm.register('newPassword')}
                    />
                    <PasswordInput
                      label="Confirm new password"
                      required
                      autoComplete="new-password"
                      disabled={changePwMutation.isPending}
                      error={pwForm.formState.errors.confirmPassword?.message}
                      {...pwForm.register('confirmPassword')}
                    />
                    <div className="mt-auto pt-2">
                      <Button type="submit" variant="secondary" icon={FiLock} loading={changePwMutation.isPending}>
                        Update password
                      </Button>
                    </div>
                  </form>
                </Card>
              </motion.div>
            </div>
          </div>
        )}
      </State>
    </>
  )
}
