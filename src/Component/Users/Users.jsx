import axios from "axios";
import { useEffect, useState } from "react";
import CardUser from "../UserCard/UserCard";
import "./Users.css";

const Users = () => {
	const [users, setUsers] = useState([]);
	const [loadig, setLoading] = useState(true);

	const API = "https://jsonplaceholder.typicode.com/users";

	useEffect(() => {
		const getUser = async () => {
			try {
				const response = await axios.get(API);

				setUsers(response.data);
			} catch (error) {
				console.log(error.message);
			} finally {
				setTimeout(() => {
					setLoading(false);
				}, 1500);
			}
		};

		getUser();
	}, []);

	if (loadig) return <h1>Loading...</h1>;

	return (
		<CardUser>
			<h1 className="heading">Learning Axios Api's</h1>

			<div className="container">
				{users?.map((item) => {
					return (
						<div className="user-box" key={`user-id-${item.id}`}>
							<p>
								<b>UserName : </b>
								{item.username}
							</p>

							<p>
								<b>UserId : </b>
								{item.id}
							</p>

							<p>
								<b>User Email : </b>
								{item.email}
							</p>
						</div>
					);
				})}
			</div>
		</CardUser>
	);
};

export default Users;
