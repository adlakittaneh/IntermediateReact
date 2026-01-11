export default function Skeleton({ loading }) {
  return loading ? <div>Loading...</div> : <div>Content</div>;
}
