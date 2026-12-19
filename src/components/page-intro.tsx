export type PageIntroProps = {
    tagline: string;
    title: string;
    body: string;
}

export default function PageIntro({tagline, title, body}: PageIntroProps) {
    return (
        <div className="flex flex-col gap-5 items-start">
          <p className="text-primary text-base">
            <strong className="font-bold">{tagline}</strong>
          </p>
          <h1 className="text-3xl font-bold font-heading text-secondary">
            {title}
          </h1>
          <p className="max-w-2xl">
            {body}
          </p>
        </div>
    )
}