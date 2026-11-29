const FormField = ({ label, htmlFor, error, children }) => (
  <div>
    <label
      htmlFor={htmlFor}
      className="block mb-1 text-[var(--secondary-color)]"
    >
      {label}
    </label>
    {children}
    {error && (
      <p
        id={`${htmlFor}-error`}
        role="alert"
        className="text-red-500 text-sm mt-1"
      >
        {error}
      </p>
    )}
  </div>
);

export default FormField;
