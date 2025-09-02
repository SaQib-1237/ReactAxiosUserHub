import axios from "axios";
import { useEffect, useState } from "react";
import CardUser from "../UserCard/UserCard";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Users.css";
import Userposts from "../UserPosts/Userposts";

const Users = () => {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [userPost, setUserPost] = useState([]);
	const [userid, setUserid] = useState("");
	const [postLoading, setPostLoading] = useState(false);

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

	const getUserPost = async (userId) => {
		setUserid(userId);
		setPostLoading(true);

		const API = "https://jsonplaceholder.typicode.com/posts";

		try {
			const response = await axios.get(API);

			setUserPost(response.data);
		} catch (error) {
			console.log("Error", error.message);
		} finally {
			setTimeout(() => {
				setPostLoading(false);
			}, 1500);
		}
	};

	if (loading) return <h1>Loading...</h1>;

	return (
		<>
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

								<button
									className="btn btn-warning mb-2"
									onClick={() => getUserPost(item.id)}
								>
									<b>UserId : </b>
									{item.id}
								</button>

								<p>
									<b>User Email : </b>
									{item.email}
								</p>
							</div>
						);
					})}
				</div>
			</CardUser>
			<hr />
			{postLoading ? (
				<h1>Loading Post...</h1>
			) : (
				<Userposts userPost={userPost} userid={userid}></Userposts>
			)}
		</>
	);
};

export default Users;
