// Calm background: soft drifting colour blobs and a faint grid.
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="aurora">
        <i className="blob b1" />
        <i className="blob b2" />
        <i className="blob b3" />
      </div>
      <div className="grid-fade" />
    </div>
  )
}
