// PhotoInput: <input type="file"> CANNOT be controlled (its value is
// read-only for security), so it is UNCONTROLLED and read through a ref
// (slide 25, quiz 6). The chosen file is turned into a data: URL with
// FileReader so the preview keeps working after the form changes.
function PhotoInput({ photo, onSelect, onBlur, error }) {
  const fileRef = React.useRef(null);

  function handleFileChange() {
    const file = fileRef.current.files[0]; // read from the DOM node
    if (!file) { onSelect(null); return; }

    const meta = { name: file.name, size: file.size, type: file.type, dataUrl: null };
    if (!file.type.startsWith("image/")) { onSelect(meta); return; } // validation will flag it

    const reader = new FileReader();
    reader.onload = () => onSelect({ ...meta, dataUrl: reader.result });
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    fileRef.current.value = ""; // the only way to clear a file input: through the ref
    onSelect(null);
    fileRef.current.focus();
  }

  const describedBy = ["photo-hint", error ? "photo-error" : null].filter(Boolean).join(" ");

  return (
    <div className="field">
      <label htmlFor="photo" className="field-label">
        Photo<span className="req" aria-hidden="true">*</span>
      </label>

      <div className="photo-row">
        <div className="photo-thumb" aria-hidden="true">
          {photo?.dataUrl ? <img src={photo.dataUrl} alt="" /> : <span>📷</span>}
        </div>
        <div className="photo-controls">
          <input
            ref={fileRef}
            id="photo"
            name="photo"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            onBlur={onBlur}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            aria-required="true"
          />
          {photo && (
            <button type="button" className="link-btn" onClick={removePhoto}>
              Remove photo
            </button>
          )}
        </div>
      </div>

      <span id="photo-hint" className="field-hint">
        {photo ? `${photo.name} · ${(photo.size / 1024).toFixed(0)} KB` : "JPG, PNG, GIF or WebP, up to 2 MB."}
      </span>
      {error && <p id="photo-error" className="field-error">{error}</p>}
    </div>
  );
}
