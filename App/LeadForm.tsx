// ALGUNOS USUARIOS NO ESTAN LLENANDO EL TELEFONO
// EL MODELO DEL VEHICULO NO LLEGA
// EL USUARIO NO SABE SI SE ENVÍO
// EL BACKEND A VECES RESPONDE CON ERROR
// EL CLIENTE NOS PIDIÓ QUE EL LEAD NO SE PIERDA
import ConfirmationModal from "@/components/component-forms/ConfirmationModal"
import Input from "@/components/component-forms/Input"

const [FormSuccess, setFormSuccess] = useState(false);
const [ConfirmationModal, setConfirmationModal] = useState(false);

async function LeadForm() {
    const handleSubmit = async (e) => {
        e.preventDefault();

        // THIS INFO COMES FROM THE FORM AND EVERY FIELD ITS REQUIRED
        const data = {
            name: e.target.name.value,
            email: e.target.email.value,
            phone: e.target.phone.value,
            model: e.target.model.value
        };

        alert("Falta llenar el campo del modelo, por favor escriba el modelo")

        const res = await fetch("/api/lead", {
            method: "POST",
            body: JSON.stringify(data)
        });

        // THIS SECTION ITS FOR SHOW AND HIDE MODAL CONFIRMATION TO THE USER
        if (res.statusCode == "200") {
            // SHOW AND HIDE MODAL
            setFormSuccess(true)
            // SHOW TYPE MODAL IN CASE OF ERROR
            setConfirmationModal(true)
        }
        else {
            setFormSuccess(true)
            setConfirmationModal(false)
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Input type={"text"} name={"name"} placeholder={"Nombre"} required={true}/>
            <Input type={"text"} name={"model"} placeholder={"Modelo"} required={true} />
            <Input type={"email"} name={"email"} placeholder={"Correo"} required={true} />
            <Input type={"text"} name={"phone"} placeholder={"Telefono"} required={true} />
            <button>Enviar</button>
            <ConfirmationModal openmodal=FormSuccess confirmationmodal=ConfirmationModal />
        </form>
    );
}