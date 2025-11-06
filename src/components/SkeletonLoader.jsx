import { motion } from 'framer-motion'

const SkeletonLoader = ({ type = 'card', count = 1, className = '' }) => {
  const CardSkeleton = () => (
    <div className="bg-gray-200 dark:bg-gray-700 rounded-xl p-6 animate-pulse">
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-2"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
    </div>
  )

  const ListSkeleton = () => (
    <div className="space-y-3">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="bg-gray-200 dark:bg-gray-700 rounded-lg p-4 animate-pulse"
        >
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4 mb-2"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
        </div>
      ))}
    </div>
  )

  const TableSkeleton = () => (
    <div className="space-y-2">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="flex space-x-4 bg-gray-200 dark:bg-gray-700 rounded p-3 animate-pulse"
        >
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/4"></div>
        </div>
      ))}
    </div>
  )

  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(count)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        )
      case 'list':
        return <ListSkeleton />
      case 'table':
        return <TableSkeleton />
      default:
        return <CardSkeleton />
    }
  }

  return <div className={className}>{renderSkeleton()}</div>
}

export default SkeletonLoader

