import { FileUpload } from '~/components/fit-file/FileUpload';
import { LapDetails } from '~/components/fit-file/LapDetails';
import { LengthDetails } from '~/components/fit-file/LengthDetails';
import { ParsingErrors } from '~/components/fit-file/ParsingErrors';
import { SessionSummary } from '~/components/fit-file/SessionSummary';
import { ErrorDisplay } from '~/components/ui/ErrorDisplay';
import { PageHeader } from '~/components/ui/PageHeader';
import { useFitFileProcessor } from '~/hooks/useFitFileProcessor';
import type { Route } from './+types/home';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'FIT File Reader' },
    { name: 'description', content: 'Garmin FIT File Swimming Data Processor' },
  ];
}

export default function Home() {
  const { file, isProcessing, result, error, handleFileSelect, processFitFile } =
    useFitFileProcessor();

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-8'>
      <div className='max-w-4xl mx-auto'>
        <PageHeader
          title='FIT File Swimming Data Processor'
          description='Upload your Garmin FIT file to analyze swimming data'
        />

        <FileUpload
          onFileSelect={handleFileSelect}
          onProcess={processFitFile}
          selectedFile={file}
          isProcessing={isProcessing}
          fileInfo={
            result
              ? {
                  fileIdMesgs: result.messages.fileIdMesgs,
                  isFIT: result.isFIT,
                  checkIntegrity: result.checkIntegrity,
                }
              : undefined
          }
        />

        {error && <ErrorDisplay error={error} />}

        {result && (
          <div className='space-y-6'>
            <SessionSummary sessionMesgs={result.messages.sessionMesgs} />
            <LapDetails lapMesgs={result.messages.lapMesgs} />
            <LengthDetails lengthMesgs={result.messages.lengthMesgs} />
            <ParsingErrors errors={result.errors} />
          </div>
        )}
      </div>
    </div>
  );
}
