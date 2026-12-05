/** "Dr. Ishani": the title is set exactly like the name (same font, size and colour). */
export default function Name({ person }) {
  return (
    <span className="whitespace-nowrap">
      {person.title && (
        <span className="mr-[0.22em]">{person.title}</span>
      )}
      {person.name}
    </span>
  )
}
