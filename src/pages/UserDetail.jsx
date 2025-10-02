import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const UserDetails = () => {
    const { id } = useParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => res.json())
            .then((data) => setUser(data));
    }, [id]);

    if (!user)
        return <p className="text-center mt-10 text-lg">Loading...</p>;

    return (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow mt-6 px-4">
            <h1 className="text-2xl font-bold mb-4 text-center md:text-left">
                {user.name}
            </h1>

            <div className="space-y-2 text-gray-700">
                <p>
                    <span className="font-semibold">Email:</span> {user.email}
                </p>
                <p>
                    <span className="font-semibold">Phone:</span> {user.phone}
                </p>
                <p>
                    <span className="font-semibold">Website:</span>{" "}
                    <a
                        href={`http://${user.website}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline"
                    >
                        {user.website}
                    </a>
                </p>
                <p>
                    <span className="font-semibold">Address:</span>{" "}
                    {user.address.street}, {user.address.city}
                </p>
            </div>

            <Link
                to="/"
                className="inline-block mt-6 text-blue-600 hover:underline"
            >
                ← Back to List
            </Link>
        </div>
    );
};

export default UserDetails;
