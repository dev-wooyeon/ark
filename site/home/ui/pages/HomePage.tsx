const HOME_STATEMENT =
  'Notes from work and life.';

const HOME_CONTEXT = 'Building backend systems at';
const PARK_SERVICE_URL = 'https://www.981park.com';

export default function HomePage() {
  return (
    <main>
      <section aria-labelledby="home-statement">
        <h1 id="home-statement" className="sr-only">
          {HOME_STATEMENT}
        </h1>
        <p className="ark-home-statement">
          {HOME_CONTEXT}{' '}
          <a
            className="ark-home-statement-service-link"
            href={PARK_SERVICE_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            @9.81park
          </a>
          .
          <br />
          {HOME_STATEMENT}
        </p>
      </section>
    </main>
  );
}
