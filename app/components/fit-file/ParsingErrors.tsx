interface ParsingErrorsProps {
  errors: any[];
}

export function ParsingErrors({ errors }: ParsingErrorsProps) {
  if (!errors || errors.length === 0) {
    return null;
  }

  return (
    <div className='bg-white rounded-lg shadow-lg p-6'>
      <h2 className='text-2xl font-bold text-red-900 mb-4'>Parsing Errors</h2>
      <div className='bg-red-50 p-4 rounded-lg'>
        <pre className='text-sm text-red-800 overflow-auto max-h-48'>
          {JSON.stringify(errors, null, 2)}
        </pre>
      </div>
    </div>
  );
}
