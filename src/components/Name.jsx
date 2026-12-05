/** "Dr. Ishani": the title sits small and italic, the name carries the weight. */
export default function Name({ person }) {
  return (
    <span className="whitespace-nowrap">
      {person.title && (
        <span className="mr-[0.12em] align-[0.55em] font-display text-[0.38em] font-normal italic tracking-wide text-gold-deep">
          {person.title}
        </span>
      )}
      {person.name}
    </span>
  )
}
