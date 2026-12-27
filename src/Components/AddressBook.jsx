import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "react-toastify";
import { Trash2 } from "lucide-react";
import SimpleForm from "./SimpleForm";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/api";
import { addAddress, getAddresses, removeAddress } from "../api/userService";

const schema = z.object({
    name: z.string().trim().min(2, "Enter a name, like Home or Work"),
    city: z.string().trim().min(2, "Enter the city"),
    phone: z.string().regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
    details: z.string().trim().min(5, "Enter the full address"),
});

const fields = [
    { name: "name", label: "Address Name", half: true },
    { name: "city", label: "City", half: true },
    { name: "phone", label: "Phone", type: "tel" },
    { name: "details", label: "Details" },
];

const emptyAddress = { name: "", city: "", phone: "", details: "" };

const AddressBook = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const queryKey = ["addresses", user.email];
    const { data: addresses = [], isPending, isError } = useQuery({ queryKey, queryFn: getAddresses });

    const remove = useMutation({
        mutationFn: removeAddress,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey });
            toast.success("Address removed");
        },
        onError: (error) => toast.error(getErrorMessage(error)),
    });

    const handleAdd = async (values, _, reset) => {
        try {
            await addAddress(values);
            await queryClient.invalidateQueries({ queryKey });
            reset(emptyAddress);
            toast.success("Address added");
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <>
            <h2 className="h5 mb-3">Saved Addresses</h2>

            {isPending && <span className="spinner-border" role="status" aria-label="Loading addresses" />}
            {isError && <p className="form-error">Couldn't load your addresses.</p>}
            {!isPending && !isError && addresses.length === 0 && (
                <p className="text-body-secondary">You have no saved addresses yet.</p>
            )}

            <ul className="list-unstyled d-flex flex-column gap-3">
                {addresses.map((address) => (
                    <li className="profile__address" key={address._id}>
                        <div>
                            <strong>{address.name}</strong>
                            <p className="mb-0">{address.details}, {address.city}</p>
                            <span className="small text-body-secondary">{address.phone}</span>
                        </div>
                        <button
                            type="button"
                            className="icon-btn"
                            aria-label={`Remove ${address.name}`}
                            disabled={remove.isPending}
                            onClick={() => remove.mutate(address._id)}
                        >
                            <Trash2 size={17} />
                        </button>
                    </li>
                ))}
            </ul>

            <h2 className="h5 mt-5 mb-3">Add New Address</h2>
            <SimpleForm
                schema={schema}
                fields={fields}
                defaultValues={emptyAddress}
                onSubmit={handleAdd}
                submitLabel="Add Address"
            />
        </>
    );
};

export default AddressBook;