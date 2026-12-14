export const FieldLabel = ({ htmlFor, children, required }) => (
  <label
    htmlFor={htmlFor}
    className="block text-xs font-medium text-muted-foreground mb-1"
  >
    {children}
    {required && " *"}
  </label>
);
