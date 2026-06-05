export default function CustomCursor({ hoveredProject, cursorPos, cursorVisible }) {
  return (
    <div
      className={`cursor ${hoveredProject ? 'hovered' : ''}`}
      style={{
        left: cursorPos.x,
        top: cursorPos.y,
        opacity: cursorVisible ? 1 : 0,
      }}
    />
  )
}
