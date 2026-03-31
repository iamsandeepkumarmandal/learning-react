export default function Input({ ref, label, isTextArea, type, ...props }) {
  const inoutClasses = "w-full p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500";
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      {
        isTextArea ?
        <textarea ref={ref} type={type} {...props} className={inoutClasses} />
        :
        <input ref={ref} type={type} {...props} className={inoutClasses} />
      }
    </div>
  )
}