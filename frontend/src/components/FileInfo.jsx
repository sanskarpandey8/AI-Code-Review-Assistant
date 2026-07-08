function FileInfo({ fileInfo }) {
  if (!fileInfo) {
    return null;
  }

  return (
    <div className="mt-8 bg-slate-50 rounded-xl border border-slate-200 p-6">

      <h3 className="text-2xl font-semibold text-slate-900 mb-6">
        Uploaded File
      </h3>

      <div className="grid grid-cols-2 gap-6">

        <div>
          <p className="text-sm text-slate-500">Filename</p>
          <p className="font-semibold">{fileInfo.filename}</p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Language</p>
          <p className="font-semibold">{fileInfo.language}</p>
        </div>

        <div>
          <p className="text-sm text-slate-500">File Size</p>
          <p className="font-semibold">
            {fileInfo.file_size} bytes
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Lines</p>
          <p className="font-semibold">
            {fileInfo.line_count}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Characters</p>
          <p className="font-semibold">
            {fileInfo.character_count}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-500">Status</p>

          <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-green-700 text-sm font-medium">
            ✓ Uploaded Successfully
          </span>

        </div>

      </div>

    </div>
  );
}

export default FileInfo;