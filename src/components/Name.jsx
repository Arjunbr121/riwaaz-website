/** "Dr. Ishani": the title in gold calligraphy (matching the "&"), the name carries the weight. */
export default function Name({ person }) {
  return (
    <span className="whitespace-nowrap">
      {person.title && (
        <span className="mr-[0.1em] align-[0.42em] font-script text-[0.6em] font-normal not-italic text-[#9a7440]">
          {person.title}
        </span>
      )}
      {person.name}
    </span>
  )
}
