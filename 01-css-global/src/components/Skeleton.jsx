export default function Skeleton({ width = "100%", height = "100%" }) {
    return <div role="status" aria-busy="true" style={{ width, height }}></div>;
}
