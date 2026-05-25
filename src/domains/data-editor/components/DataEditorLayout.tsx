import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { ROUTES } from '../../../shared/constants/routes'
import { ExportMenu } from '../../export/components/ExportMenu'
import { CreateFlowProgress } from '../../visualization/components/CreateFlowProgress'
import { ChartStudioTab } from './ChartStudioTab'
import { DashboardTab } from './DashboardTab'
import { EditorTabs, type EditorTabId } from './EditorTabs'
import { RawDataTab } from './RawDataTab'

export function DataEditorLayout() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<EditorTabId>('raw')
  const [exportOpen, setExportOpen] = useState(false)

  return (
    <main className="flex h-screen flex-col overflow-hidden bg-white text-dark">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-white px-6">
        <div className="flex items-center gap-4">
          <button className="text-sm font-bold text-muted hover:text-dark" onClick={() => navigate(ROUTES.dataCheck)} type="button">
            Back
          </button>
          <span className="text-sm font-black text-dark">Create visualization</span>
        </div>
        <CreateFlowProgress activeStep={3} />
        <div className="flex items-center gap-2">
          <Button onClick={() => setExportOpen(true)} variant="secondary">
            Export
          </Button>
          <Button variant="dark">Save</Button>
        </div>
      </header>
      <EditorTabs activeTab={activeTab} onChange={setActiveTab} />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {activeTab === 'raw' && <RawDataTab />}
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'studio' && <ChartStudioTab />}
      </div>
      <ExportMenu onClose={() => setExportOpen(false)} open={exportOpen} />
    </main>
  )
}
