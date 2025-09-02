import "./Userpost.css";

const Userposts = ({ userPost, userid }) => {
	return (
		<div className="post-container">
			{userPost.map((post) => {
				return (
					<>
						{userid == post.userId && (
							<div className="user-post">
								<h3>UserId : {post.userId}</h3>

								<p>
									<b>Title : </b>
									{post.title}
								</p>

								<p>
									<b>Body : </b>
									{post.body}
								</p>
							</div>
						)}
					</>
				);
			})}
		</div>
	);
};

export default Userposts;
