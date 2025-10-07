import { type FC } from "react";

const postEndpointUrl =
	"https://jsonplaceholder.typicode.com/posts";
type Post = {
	userId: number;
	id: number;
	title: string;
	body: string;
};

const PostList: FC = () => {
	return (
		<div className="w-full p-24">
			<h1 className="text-4xl font-bold">Post List</h1>
			{/* Render the list of posts here */}
			{/* When user clicks on a post, change the state to "selected" */}
		</div>
	);
};

export default PostList;
