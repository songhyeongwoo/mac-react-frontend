import { Link } from 'react-router-dom'
import { EmptyState } from '../../../shared/components/EmptyState'
import { ROUTES } from '../../../shared/constants/routes'

export function ProjectEmptyState() {
  return (
    <div className="flex flex-1 items-center justify-center p-8">
      <EmptyState
        action={
          <Link
            className="inline-flex w-full justify-center rounded-xl bg-accent py-3 text-sm font-black text-white shadow-md shadow-accent/20 transition hover:bg-indigo-700"
            to={ROUTES.newVisualization}
          >
            Create first visualization
          </Link>
        }
        description="Create a visualization to see saved dashboards and charts here."
        title="No projects yet"
      />
    </div>
  )
}
