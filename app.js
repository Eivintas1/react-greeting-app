function GreetingApp() {

    const [name, setName] = React.useState('');
    const [greeting, setGreeting] = React.useState('');

    function greetUser() {
        setGreeting("Hello, " + name + "!");
    }

    return (
        <div>
            <h1>Greeting App</h1>

            <label>Enter your name: </label>
            <br />

            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br /><br />
            <button onClick={greetUser}>Greet Me</button>
            <h2>{greeting}</h2>
        </div>
    );
}
ReactDOM.render(<GreetingApp />, document.getElementById('root'));

                
                