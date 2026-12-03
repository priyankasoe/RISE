import { constellation } from 'asciify-engine/kit';
import PageHeader from '../components/PageHeader';
import SectionHead from '../components/SectionHead';
import { EVENT } from '../data/event';
import { ASSOCIATED_PEOPLE, RESUME_URL, TEAM_MEMBERS } from '../data/team';

const Team = () => (
  <>
    <title>{`Meet the team · RISE ${EVENT.year}`}</title>
    <div className="opening">
      <PageHeader title="Meet the team" preset={constellation}>
        <p>
          Meet the students organizing RISE through the {EVENT.organizer}.
        </p>
      </PageHeader>

      <section className="section">
        <div className="container split">
          <div>
            <SectionHead title="The people behind RISE" />
            {TEAM_MEMBERS.length > 0 ? (
              <ul className="people">
                {TEAM_MEMBERS.map((member) => (
                  <li key={member.name}>
                    <h3>{member.name}</h3>
                    <p className="people__role">{member.role}</p>
                    {member.email && (
                      <a className="text-link" href={`mailto:${member.email}`}>{member.email}</a>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="statement">
                <h2>Team profiles coming soon</h2>
                <p className="tag">Names to be confirmed</p>
                <p>Add confirmed names, roles, and Purdue emails in <code>src/data/team.js</code>.</p>
              </div>
            )}
          </div>

          <aside className="aside">
            <p className="meta">Contact the organizers</p>
            {EVENT.contactEmails.map((email) => (
              <p key={email}><a className="text-link" href={`mailto:${email}`}>{email}</a></p>
            ))}
            <p className="meta">Presenter resumes</p>
            {RESUME_URL ? (
              <a className="btn btn-primary" href={RESUME_URL} target="_blank" rel="noreferrer">
                <span className="btn__label">Submit a resume</span>
              </a>
            ) : (
              <>
                <p>A Google Drive submission link can be added here for presenters who want their resumes included on the website.</p>
                <span className="btn btn-primary" aria-disabled="true">
                  <span className="btn__label">Submit a resume</span>
                </span>
                <span className="tag">Drive link to be added</span>
              </>
            )}
          </aside>
        </div>
      </section>
    </div>

    <section className="section section--rule">
      <div className="container">
        <SectionHead title="Associated People" />
        <ul className="people">
          {ASSOCIATED_PEOPLE.map((person) => (
            <li key={person.name}>
              <h3>{person.name}</h3>
              <p className="people__role">{person.role}</p>
              {person.url && (
                <a className="text-link" href={person.url} target="_blank" rel="noreferrer">
                  Purdue profile
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default Team;
