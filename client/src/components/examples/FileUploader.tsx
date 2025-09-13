import FileUploader from '../FileUploader';

export default function FileUploaderExample() {
  return (
    <div className="max-w-2xl">
      <FileUploader 
        propertyId="prop-123"
        onFilesUploaded={(files) => console.log('Files uploaded:', files)}
        maxFiles={5}
      />
    </div>
  );
}