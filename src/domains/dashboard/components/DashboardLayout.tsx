import { useState } from 'react'
import { DashboardSidebar, type DashboardTabId } from './DashboardSidebar'
import { GalleryTab } from './GalleryTab'
import { ProjectList } from './ProjectList'
import { TemplateTab } from './TemplateTab'

export function DashboardLayout() {
  const [activeTab, setActiveTab] = useState<DashboardTabId>('projects')

  return (
    <main className="min-h-screen bg-surface text-dark">
      <DashboardSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <section className="ml-60 flex h-screen flex-col overflow-hidden">
        {activeTab === 'projects' && <ProjectList />}
        {activeTab === 'templates' && <TemplateTab />}
        {activeTab === 'gallery' && <GalleryTab />}
      </section>
    </main>
  )
}
