import { capillary } from 'asciify-engine/kit';
import PageHeader from '../components/PageHeader';
import SectionHead from '../components/SectionHead';
import { EVENT } from '../data/event';
import { SCHEDULE } from '../data/schedule';

const Schedule = () => (
  <>
    <title>{`Schedule · RISE ${EVENT.year}`}</title>
    <div className="opening">
      <PageHeader title="Schedule" preset={capillary} interactive>
        <p>
          Join us {EVENT.date} from {EVENT.startTime} to {EVENT.endTime} at {EVENT.venue}, {EVENT.floor}.
        </p>
      </PageHeader>

      <section className="section">
        <div className="container split">
          {SCHEDULE.length > 0 ? (
            <div>
              <SectionHead title="Sessions" />
              <ol className="timetable">
                {SCHEDULE.map((item) => (
                  <li key={`${item.time}-${item.title}`}>
                    <time className="timetable__time">{item.time}</time>
                    <div className="timetable__content">
                      <span className="timetable__title">{item.title}</span>
                      {item.details && <p className="timetable__details">{item.details}</p>}
                      {item.place && <span className="timetable__place">{item.place}</span>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div>
              <SectionHead title="Schedule" tag="Details pending">
                <p>Session details will be posted here once confirmed.</p>
              </SectionHead>
            </div>
          )}

          <aside className="aside">
            <p className="meta">Where</p>
            <p>
              {EVENT.venue}, {EVENT.floor}<br />
              {EVENT.university}<br />
              {EVENT.address}
            </p>
            <p className="meta">When</p>
            <p><time dateTime={EVENT.isoDate}>{EVENT.date}</time><br />{EVENT.startTime}–{EVENT.endTime}</p>
            <a className="arrow-link" href={EVENT.mapUrl} target="_blank" rel="noreferrer">
              Open in Google Maps
            </a>
          </aside>
        </div>
      </section>
    </div>
  </>
);

export default Schedule;
