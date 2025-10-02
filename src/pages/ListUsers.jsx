import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ListUsers = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [newUser, setNewUser] = useState({ name: "", email: "", company: { name: "" } });

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
            })
            .catch((err) => console.log(err));
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newUser.name || !newUser.email) {
            alert("Please enter your name and email");
            return;
        }

        const addUser = {
            id: Date.now(),
            name: newUser.name,
            email: newUser.email,
            company: { name: newUser.company?.name || "N/A" },
        };

        setUsers([addUser, ...users]);
        setNewUser({ name: "", email: "", company: { name: "" } });
    };

    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto px-4">
            <h1 className="text-3xl font-bold mb-6 text-center">User List</h1>

            {/* Add User Form */}
            <form
                onSubmit={handleSubmit}
                className="bg-white p-4 rounded shadow mb-6 w-full"
            >
                <h2 className="text-xl font-semibold mb-3">Add New User</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                        type="text"
                        placeholder="Name *"
                        value={newUser.name}
                        onChange={(e) =>
                            setNewUser({ ...newUser, name: e.target.value })
                        }
                        className="border p-2 rounded w-full"
                    />
                    <input
                        type="email"
                        placeholder="Email *"
                        value={newUser.email}
                        onChange={(e) =>
                            setNewUser({ ...newUser, email: e.target.value })
                        }
                        className="border p-2 rounded w-full"
                    />
                    <input
                        type="text"
                        placeholder="Company"
                        value={newUser.company?.name}
                        onChange={(e) =>
                            setNewUser({ ...newUser, company: { name: e.target.value } })
                        }
                        className="border p-2 rounded w-full"
                    />
                </div>
                <button
                    type="submit"
                    className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full md:w-auto"
                >
                    Add User
                </button>
            </form>

            {/* Search */}
            <input
                type="text"
                placeholder="Search by name or email"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border p-2 rounded mb-4"
            />

            {/* Responsive Table */}
            <div className="overflow-x-auto">
                <table className="w-full bg-white rounded shadow min-w-[500px]">
                    <thead className="bg-gray-200">
                    <tr>
                        <th className="p-3 text-left">Name</th>
                        <th className="p-3 text-left">Email</th>
                        <th className="p-3 text-left">Company</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredUsers.map((user) => (
                        <tr key={user.id} className="border-t hover:bg-gray-50">
                            <td className="p-3">
                                <Link
                                    to={`/user/${user.id}`}
                                    className="text-blue-600 hover:underline"
                                >
                                    {user.name}
                                </Link>
                            </td>
                            <td className="p-3">{user.email}</td>
                            <td className="p-3">{user.company?.name || "N/A"}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ListUsers;
