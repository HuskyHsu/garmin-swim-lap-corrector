interface ErrorDisplayProps {
  error: string;
}

export function ErrorDisplay({ error }: ErrorDisplayProps) {
  return (
    <div className='bg-red-50 border border-red-200 rounded-lg p-4 mb-6'>
      <h3 className='text-red-800 font-medium mb-2'>Error</h3>
      <p className='text-red-600'>{error}</p>
    </div>
  );
}
