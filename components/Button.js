export default function Button({ children, variant = 'primary', ...props }) {
  const baseClasses = "px-6 py-3 rounded-lg font-semibold transition duration-200"
  
  const variants = {
    primary: "bg-primary text-white hover:bg-blue-700",
    secondary: "bg-secondary text-white hover:bg-red-700",
    accent: "bg-accent text-white hover:bg-green-700",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white"
  }
  
  return (
    <button className={`${baseClasses} ${variants[variant]}`} {...props}>
      {children}
    </button>
  )
}