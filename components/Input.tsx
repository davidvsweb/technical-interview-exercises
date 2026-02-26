type InputProps {
    name: string
    placeholder: string;
    required: Boolean;
    type: String;
    errorMessage: String;
    showError: boolean;
}

export default function Input(props: InputProps){
    return(
        <input className="p-2 border rounded" type={type} name={name} placeholder={placeholder} required={required} />
        {showError && errorMessage && (
        <p className="text-red-500 text-sm mt-1">
          {errorMessage}
        </p>
      )}
    )
}