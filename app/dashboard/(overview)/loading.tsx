import LoadingSpinner from '@/app/ui/loading-spinner';
 
export default function Loading() {
  return (
    <div className="flex justify-center items-center h-64">
      <LoadingSpinner />
    </div>
  );
}