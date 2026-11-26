export default function Reveal({ as: Element = "div", className = "", children, ...props }) {
  return <Element className={`reveal ${className}`.trim()} {...props}>{children}</Element>;
}
