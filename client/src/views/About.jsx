export default function About() {
  return (
    <>
      <h1>About</h1>
      <p>Problem: hard to compare top QBs without checking a bunch of sites.</p>
      <p>Who it's for: fans, fantasy football people, casual bettors.</p>
      <p>Tracks: QB name, team, position, a quick note, one stat. More fields later.</p>

      <h2>Data Model</h2>
      <table>
        <caption>Planned Data Fields</caption>
        <thead>
          <tr>
            <th scope="col">Field</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Name</th>
            <td>Quarterback's full name</td>
          </tr>
          <tr>
            <th scope="row">Team</th>
            <td>Current NFL team</td>
          </tr>
          <tr>
            <th scope="row">Passing Yards</th>
            <td>Total passing yards this season</td>
          </tr>
          <tr>
            <th scope="row">Touchdowns</th>
            <td>Passing touchdowns thrown</td>
          </tr>
          <tr>
            <th scope="row">Interceptions</th>
            <td>Passes thrown that were intercepted</td>
          </tr>
          <tr>
            <th scope="row">Passer Rating</th>
            <td>NFL's overall efficiency rating, 0 to 158.3</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
