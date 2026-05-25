import { cn } from '../../../shared/utils/cn'

export type EditorTabId = 'raw' | 'dashboard' | 'studio'

const tabs: Array<{ id: EditorTabId; label: string }> = [
  { id: 'raw', label: 'Raw data' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'studio', label: 'Chart Studio' },
]

interface EditorTabsProps {
  activeTab: EditorTabId
  onChange: (tab: EditorTabId) => void
}

export function EditorTabs({ activeTab, onChange }: EditorTabsProps) {
  return (
    <div className="flex border-b border-border bg-white px-6">
      {tabs.map((tab) => (
        <button className={cn('tab-btn', activeTab === tab.id && 'active')} key={tab.id} onClick={() => onChange(tab.id)} type="button">
          {tab.label}
        </button>
      ))}
    </div>
  )
}
