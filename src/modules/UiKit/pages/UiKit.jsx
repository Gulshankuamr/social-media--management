import { useState } from 'react'
import {
  FiCheck, FiCopy, FiEdit, FiHome, FiLayers, FiMoon, FiPlus, FiSend,
  FiSettings, FiSun, FiTrash2, FiUploadCloud, FiUsers, FiZap,
} from 'react-icons/fi'
import { useTheme } from '@/context/ThemeContext'
import {
  ActionButton, ActionButtons, AlertPopup, Avatar, AvatarGroup, Badge,
  Breadcrumb, Button, Card, Checkbox, Chips, ConfirmDialog, CopyableText,
  DataTable, DatePicker, Drawer, DropdownMenu, EmptyState, ErrorState,
  FileUpload, IconButton, ImageUpload, Input, List, Loader, Modal,
  MultiSelect, PageHeader, Pagination, PasswordInput, Popover, Progress,
  RadioGroup, SearchInput, SegmentedTabs, Select, Separator, SidebarItem,
  Skeleton, StatCard, State, StatusBadge, Switch, Tabs, Textarea,
  TimeInput, Tooltip, TopBar, notify,
} from '@/shared/ui'

const CATEGORIES = [
  ['tokens', 'Theme Tokens'],
  ['actions', 'Actions'],
  ['forms', 'Forms'],
  ['upload', 'Upload'],
  ['data', 'Data'],
  ['popups', 'Popups'],
  ['navigation', 'Navigation'],
  ['feedback', 'Feedback'],
]

const COLOR_TOKENS = [
  ['--primary', 'bg-primary', 'Primary (mint)'],
  ['--secondary', 'bg-secondary', 'Secondary (hue)'],
  ['--success', 'bg-success', 'Success'],
  ['--warning', 'bg-warning', 'Warning'],
  ['--danger', 'bg-danger', 'Danger'],
  ['--info', 'bg-info', 'Info'],
  ['--background', 'bg-background', 'Background'],
  ['--surface', 'bg-surface', 'Surface'],
  ['--border', 'bg-border', 'Border'],
  ['--text', 'bg-text', 'Text'],
  ['--muted', 'bg-muted', 'Muted'],
]

const TABLE_ROWS = [
  { id: 1, name: 'Asha Verma', role: 'Admin', status: 'published', posts: 42 },
  { id: 2, name: 'Ravi Kumar', role: 'Editor', status: 'scheduled', posts: 19 },
  { id: 3, name: 'Neha Singh', role: 'Manager', status: 'failed', posts: 8 },
  { id: 4, name: 'Arjun Patel', role: 'Viewer', status: 'draft', posts: 5 },
  { id: 5, name: 'Priya Nair', role: 'Editor', status: 'queued', posts: 27 },
]

function Example({ title, code, children }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      notify.success('Code copied')
      setTimeout(() => setCopied(false), 1500)
    } catch {
      notify.error('Copy failed')
    }
  }
  return (
    <section className="card mb-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-text">{title}</h3>
        <button
          type="button"
          onClick={copy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted transition hover:bg-primary/15 hover:text-text"
        >
          {copied ? <FiCheck className="size-3.5 text-success-fg" /> : <FiCopy className="size-3.5" />}
          {copied ? 'Copied' : 'Copy code'}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  )
}

export default function UiKit() {
  const { theme, toggle } = useTheme()
  const [section, setSection] = useState('tokens')
  const [search, setSearch] = useState('')
  const [chips, setChips] = useState('month')
  const [multi, setMulti] = useState(['instagram', 'linkedin'])
  const [checked, setChecked] = useState(true)
  const [radio, setRadio] = useState('now')
  const [sw, setSw] = useState(true)
  const [files, setFiles] = useState([])
  const [images, setImages] = useState([])
  const [uploadPct, setUploadPct] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [tab, setTab] = useState('overview')
  const [seg, setSeg] = useState('week')
  const [page, setPage] = useState(2)
  const [activeSide, setActiveSide] = useState('Home')
  const [tableLoading, setTableLoading] = useState(false)
  const [selectedIds, setSelectedIds] = useState([1])

  const simulateUpload = (setter) => (next) => {
    setter(next)
    if (!next.length) return
    setUploadPct(15)
    setTimeout(() => setUploadPct(60), 250)
    setTimeout(() => setUploadPct(100), 550)
    setTimeout(() => setUploadPct(0), 1200)
  }

  return (
    <>
      <PageHeader title="UI Kit" subtitle="Reusable components powered by the current project theme">
        <Button
          variant="ghost"
          size="sm"
          icon={theme === 'dark' ? FiSun : FiMoon}
          onClick={toggle}
        >
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </Button>
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
        <aside className="card h-fit !p-2 lg:sticky lg:top-24">
          <nav aria-label="UI Kit categories" className="flex flex-wrap gap-1 lg:flex-col">
            {CATEGORIES.map(([id, label]) => (
              <SidebarItem
                key={id}
                label={label}
                active={section === id}
                onClick={() => setSection(id)}
                className="w-auto lg:w-full"
              />
            ))}
          </nav>
        </aside>

        <div className="min-w-0">
          {section === 'tokens' && (
            <Example
              title="Color Tokens (src/index.css)"
              code={`/* Use semantic tokens anywhere */\nbackground: var(--surface);\nborder-color: var(--border);\ncolor: var(--text);`}
            >
              <div className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {COLOR_TOKENS.map(([token, cls, name]) => (
                  <div key={token} className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3">
                    <span className={`size-10 shrink-0 rounded-xl border border-border ${cls}`} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-text">{name}</p>
                      <code className="text-xs text-muted">{token}</code>
                    </div>
                  </div>
                ))}
              </div>
            </Example>
          )}

          {section === 'actions' && (
            <>
              <Example
                title="Buttons — Variants, Sizes, Loading & Disabled"
                code={`<Button variant="primary" icon={FiPlus}>Primary</Button>\n<Button variant="danger" loading>Saving</Button>\n<Button disabled>Disabled</Button>`}
              >
                <Button icon={FiPlus}>Primary</Button>
                <Button variant="secondary" icon={FiSend}>Secondary</Button>
                <Button variant="info">Info</Button>
                <Button variant="success">Success</Button>
                <Button variant="warning">Warning</Button>
                <Button variant="danger" icon={FiTrash2}>Danger</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
                <Button loading>Loading</Button>
                <Button disabled>Disabled</Button>
              </Example>

              <Example
                title="IconButton"
                code={`<IconButton icon={FiEdit} label="Edit" variant="info" />\n<IconButton icon={FiTrash2} label="Delete" variant="danger" />`}
              >
                <IconButton icon={FiPlus} label="Add" variant="primary" />
                <IconButton icon={FiEdit} label="Edit" variant="info" />
                <IconButton icon={FiTrash2} label="Delete" variant="danger" />
                <IconButton icon={FiSettings} label="Settings" shape="rounded" />
                <IconButton icon={FiZap} label="Loading" loading />
              </Example>

              <Example
                title="ActionButton & ActionButtons"
                code={`<ActionButtons onView={fn} onEdit={fn} onApprove={fn} onReject={fn} onDelete={fn} />`}
              >
                {['view', 'edit', 'add', 'update', 'delete', 'approve', 'reject', 'deactivate'].map((a) => (
                  <ActionButton key={a} action={a} withLabel onClick={() => notify.info(`Action: ${a}`)} />
                ))}
                <Separator />
                <ActionButtons
                  onView={() => notify.info('View')}
                  onEdit={() => notify.info('Edit')}
                  onApprove={() => notify.success('Approved')}
                  onReject={() => notify.warning('Rejected')}
                  onDelete={() => setConfirmOpen(true)}
                />
              </Example>

              <Example
                title="DropdownMenu"
                code={`<DropdownMenu items={[{ label: 'Edit', icon: FiEdit, onClick: fn }, { divider: true }, { label: 'Delete', icon: FiTrash2, danger: true }]} />`}
              >
                <DropdownMenu
                  align="left"
                  trigger={<Button variant="outline" size="sm">Open menu</Button>}
                  items={[
                    { label: 'Edit item', icon: FiEdit, onClick: () => notify.info('Edit clicked') },
                    { label: 'Duplicate', icon: FiCopy, onClick: () => notify.info('Duplicate clicked') },
                    { divider: true },
                    { label: 'Delete', icon: FiTrash2, danger: true, onClick: () => setConfirmOpen(true) },
                  ]}
                />
              </Example>
            </>
          )}

          {section === 'forms' && (
            <>
              <Example
                title="Inputs, PasswordInput, SearchInput & Textarea"
                code={`<Input label="Email" placeholder="name@example.com" />\n<PasswordInput label="Password" />\n<SearchInput value={q} onChange={setQ} />`}
              >
                <div className="grid w-full gap-4 md:grid-cols-2">
                  <Input label="Email" required placeholder="name@example.com" hint="Used for notifications." />
                  <Input label="Error state" error="This field is required" defaultValue="bad-input" />
                  <PasswordInput label="Password" placeholder="Enter password" />
                  <Input label="Disabled" disabled value="Read only value" readOnly />
                  <SearchInput value={search} onChange={setSearch} placeholder="Search components..." />
                  <Textarea label="Caption" placeholder="Write your post caption..." rows={3} />
                </div>
              </Example>

              <Example
                title="Select, MultiSelect, DatePicker & TimeInput"
                code={`<Select label="Platform" options={['Instagram', 'LinkedIn']} />\n<MultiSelect label="Channels" value={multi} onChange={setMulti} options={['instagram', 'linkedin', 'facebook']} />`}
              >
                <div className="grid w-full gap-4 md:grid-cols-2">
                  <Select label="Platform" placeholder="Choose platform" options={['Instagram', 'Facebook', 'LinkedIn']} />
                  <MultiSelect label="Channels" value={multi} onChange={setMulti} options={['instagram', 'linkedin', 'facebook']} />
                  <DatePicker label="Publish date" />
                  <TimeInput label="Publish time" />
                </div>
              </Example>

              <Example
                title="Checkbox, RadioGroup, Switch & Chips"
                code={`<Checkbox label="Notify team" checked={checked} onChange={(e) => setChecked(e.target.checked)} />\n<Switch label="Auto-publish" checked={sw} onChange={setSw} />`}
              >
                <div className="grid w-full gap-5 md:grid-cols-2">
                  <Checkbox label="Notify team on publish" description="Sends an email summary." checked={checked} onChange={(e) => setChecked(e.target.checked)} />
                  <Switch label="Auto-publish scheduled posts" checked={sw} onChange={setSw} />
                  <RadioGroup label="Schedule mode" value={radio} onChange={setRadio} options={[{ value: 'now', label: 'Post now' }, { value: 'later', label: 'Schedule later' }, { value: 'draft', label: 'Save draft' }]} />
                  <Chips options={['month', 'week', 'day']} value={chips} onChange={setChips} />
                </div>
              </Example>
            </>
          )}

          {section === 'upload' && (
            <>
              <Example
                title="FileUpload (Drag & Drop, Validation, Progress)"
                code={`<FileUpload accept=".pdf,.csv,.png" maxSizeMB={10} value={files} onChange={setFiles} progress={uploadPct} />`}
              >
                <div className="w-full">
                  <FileUpload accept=".pdf,.csv,.txt,.png,.jpg" maxSizeMB={10} value={files} onChange={simulateUpload(setFiles)} progress={uploadPct} />
                </div>
              </Example>
              <Example
                title="ImageUpload (Preview, Multiple, Remove)"
                code={`<ImageUpload multiple maxSizeMB={5} value={images} onChange={setImages} />`}
              >
                <div className="w-full">
                  <ImageUpload multiple maxSizeMB={5} value={images} onChange={simulateUpload(setImages)} progress={uploadPct} />
                </div>
              </Example>
            </>
          )}

          {section === 'data' && (
            <>
              <Example
                title="StatCard & Card"
                code={`<StatCard label="Scheduled Posts" value="128" icon={FiLayers} trend="+14% this week" positive />`}
              >
                <div className="grid w-full gap-4 md:grid-cols-3">
                  <StatCard label="Scheduled Posts" value="128" icon={FiLayers} trend="+14% this week" positive />
                  <StatCard label="Team Members" value="12" icon={FiUsers} trend="+2 new" positive />
                  <StatCard label="Failed Publishes" value="3" icon={FiUploadCloud} trend="-1 vs yesterday" positive={false} />
                </div>
                <Card className="w-full" title="Campaign Summary" subtitle="Reusable Card with header & footer" actions={<Badge variant="success" dot>Active</Badge>} footer={<p className="text-xs text-muted">Updated just now</p>}>
                  <p className="text-sm text-muted">Use Card for grouping related stats, forms, or summaries.</p>
                </Card>
              </Example>

              <Example
                title="Badges, StatusBadge, Avatars & CopyableText"
                code={`<Badge variant="success" dot>Live</Badge>\n<AvatarGroup items={[{ name: 'Asha' }, { name: 'Ravi' }]} max={3} />\n<CopyableText text="https://api.example.com" />`}
              >
                {['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'neutral'].map((v) => (
                  <Badge key={v} variant={v} dot>{v}</Badge>
                ))}
                {['draft', 'scheduled', 'queued', 'processing', 'published', 'failed', 'cancelled'].map((s) => (
                  <StatusBadge key={s} status={s} />
                ))}
                <Avatar name="Asha Verma" size="sm" />
                <Avatar name="Ravi Kumar" />
                <AvatarGroup items={[{ name: 'Asha Verma' }, { name: 'Ravi Kumar' }, { name: 'Neha Singh' }, { name: 'Arjun Patel' }, { name: 'Priya Nair' }]} max={3} />
                <CopyableText text="https://social-studio.example/api" />
              </Example>

              <Example
                title="DataTable (Search, Sort, Selection, Pagination, Loading)"
                code={`<DataTable searchable selectable columns={columns} data={rows} pageSize={3} />`}
              >
                <div className="w-full">
                  <div className="mb-2 flex justify-end">
                    <Switch label="Simulate loading" checked={tableLoading} onChange={setTableLoading} />
                  </div>
                  <DataTable
                    searchable
                    selectable
                    loading={tableLoading}
                    selectedIds={selectedIds}
                    onSelectionChange={setSelectedIds}
                    pageSize={3}
                    data={TABLE_ROWS}
                    columns={[
                      { key: 'name', title: 'Name', sortable: true },
                      { key: 'role', title: 'Role', sortable: true },
                      { key: 'posts', title: 'Posts', sortable: true },
                      { key: 'status', title: 'Status', render: (r) => <StatusBadge status={r.status} /> },
                      { key: 'a', title: 'Actions', render: () => <ActionButtons onView={() => notify.info('View')} onEdit={() => notify.info('Edit')} onDelete={() => setConfirmOpen(true)} /> },
                    ]}
                  />
                </div>
              </Example>

              <Example title="List" code={`<List items={[{ id: 1, title: 'Instagram Post', subtitle: 'Scheduled for 5:00 PM' }]} />`}>
                <List
                  className="w-full"
                  items={[
                    { id: 1, title: 'Instagram Carousel', subtitle: 'Scheduled for 5:00 PM', trailing: <StatusBadge status="scheduled" /> },
                    { id: 2, title: 'LinkedIn Update', subtitle: 'Published yesterday', trailing: <StatusBadge status="published" /> },
                  ]}
                />
              </Example>
            </>
          )}

          {section === 'popups' && (
            <>
              <Example
                title="Modal, ConfirmDialog, Drawer, Popover, Tooltip & Toasts"
                code={`<Modal open={open} size="md" title="Edit Post" onClose={() => setOpen(false)}>...</Modal>\nnotify.success('Saved')`}
              >
                <Button onClick={() => setModalOpen(true)}>Open modal</Button>
                <Button variant="danger" onClick={() => setConfirmOpen(true)}>Confirm dialog</Button>
                <Button variant="outline" onClick={() => setDrawerOpen(true)}>Open drawer</Button>
                <Popover trigger={<Button variant="ghost">Open popover</Button>}>
                  {(close) => (
                    <div className="space-y-2">
                      <p className="font-semibold">Quick actions</p>
                      <p className="text-xs text-muted">Click outside or press Escape to close.</p>
                      <Button size="sm" onClick={close}>Got it</Button>
                    </div>
                  )}
                </Popover>
                <Tooltip content="Helpful hint text" position="top">
                  <Button variant="ghost">Hover tooltip</Button>
                </Tooltip>
                <Button variant="ghost" onClick={() => notify.success('Saved!')}>Success toast</Button>
                <Button variant="ghost" onClick={() => notify.error('Something failed')}>Error toast</Button>
                <Button variant="ghost" onClick={() => notify.warning('Check inputs')}>Warning toast</Button>
                <Button variant="ghost" onClick={() => notify.info('FYI message')}>Info toast</Button>
              </Example>

              <Example title="AlertPopup" code={`<AlertPopup variant="warning" title="Heads up" message="Draft is unsaved." />`}>
                <div className="w-full space-y-2.5">
                  <AlertPopup variant="success" title="Published" message="Your post is now live." />
                  <AlertPopup variant="info" title="Tip" message="Schedule posts ahead for better reach." />
                  <AlertPopup variant="warning" title="Warning" message="One account needs reconnection." />
                  <AlertPopup variant="error" title="Error" message="Failed to upload video file." />
                </div>
              </Example>
            </>
          )}

          {section === 'navigation' && (
            <>
              <Example
                title="Tabs & SegmentedTabs"
                code={`<Tabs items={['overview', 'analytics', 'logs']} value={tab} onChange={setTab} />\n<SegmentedTabs items={['day', 'week', 'month']} value={seg} onChange={setSeg} />`}
              >
                <div className="w-full space-y-4">
                  <Tabs items={[{ value: 'overview', label: 'Overview', icon: FiHome }, { value: 'team', label: 'Team', icon: FiUsers }, { value: 'settings', label: 'Settings', icon: FiSettings }]} value={tab} onChange={setTab} />
                  <SegmentedTabs items={['day', 'week', 'month']} value={seg} onChange={setSeg} />
                </div>
              </Example>

              <Example
                title="Breadcrumb, Pagination, SidebarItem & TopBar"
                code={`<Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'UI Kit' }]} />\n<Pagination page={page} totalPages={6} onChange={setPage} />`}
              >
                <div className="w-full space-y-4">
                  <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shared', to: '/ui-kit' }, { label: 'UI Kit' }]} />
                  <Pagination page={page} totalPages={6} onChange={setPage} />
                  <div className="grid max-w-xs gap-1">
                    {[['Home', FiHome, 3], ['Users', FiUsers], ['Settings', FiSettings]].map(([label, Icon, badge]) => (
                      <SidebarItem key={label} label={label} icon={Icon} badge={badge} active={activeSide === label} onClick={() => setActiveSide(label)} />
                    ))}
                  </div>
                  <TopBar title="Preview TopBar" right={<Badge variant="primary">v1.0</Badge>} />
                </div>
              </Example>
            </>
          )}

          {section === 'feedback' && (
            <>
              <Example
                title="Loader, Skeleton, Progress & Separator"
                code={`<Loader label="Loading data..." />\n<Progress value={72} showValue label="Upload" />`}
              >
                <div className="w-full space-y-4">
                  <div className="flex flex-wrap items-center gap-5">
                    <Loader size="sm" />
                    <Loader size="md" label="Loading..." />
                    <Loader size="lg" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  <Progress value={72} showValue label="Publishing progress" />
                  <Progress value={45} variant="warning" size="sm" />
                  <Progress value={90} variant="success" size="lg" />
                  <Separator label="OR" />
                </div>
              </Example>

              <Example
                title="EmptyState, ErrorState & State Wrapper"
                code={`<EmptyState title="No posts yet" action={<Button icon={FiPlus}>Create post</Button>} />\n<ErrorState onRetry={refetch} />`}
              >
                <div className="grid w-full gap-4 md:grid-cols-2">
                  <EmptyState title="No posts yet" description="Create your first scheduled post to get started." action={<Button size="sm" icon={FiPlus}>Create post</Button>} />
                  <ErrorState description="Network timeout while loading analytics." onRetry={() => notify.info('Retrying...')} />
                  <State query={{ isLoading: true }} />
                  <State query={{ data: [] }} empty="Nothing matched your filter." />
                </div>
              </Example>
            </>
          )}
        </div>
      </div>

      <Modal
        open={modalOpen}
        size="md"
        title="Modal Preview"
        description="Native dialog with Escape key & backdrop dismiss"
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => { setModalOpen(false); notify.success('Confirmed!') }}>Save</Button>
          </>
        }
      >
        <p className="text-sm text-muted">Any form or content goes cleanly inside this modal body.</p>
      </Modal>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this item?"
        message="This action cannot be undone."
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => { setConfirmOpen(false); notify.success('Deleted (demo)') }}
      />

      <Drawer
        open={drawerOpen}
        title="Details Drawer"
        onClose={() => setDrawerOpen(false)}
        footer={<Button onClick={() => setDrawerOpen(false)}>Done</Button>}
      >
        <p className="text-sm text-muted">Slide-over sheet for quick edits, filters, or details.</p>
      </Drawer>
    </>
  )
}
