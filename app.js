// ================= NAVBAR =================

function Navbar() {

return (

<nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">

<div className="container">

<a 
className="navbar-brand fw-bold text-primary fs-2"
href="#inicio"
>
Sorriso Saudável
</a>

<button
className="navbar-toggler"
type="button"
data-bs-toggle="collapse"
data-bs-target="#menuNavbar"
>

<span className="navbar-toggler-icon"></span>

</button>

<div className="collapse navbar-collapse" id="menuNavbar">

<ul className="navbar-nav ms-auto me-3">

<li className="nav-item">
<a className="nav-link" href="#inicio">Início</a>
</li>

<li className="nav-item">
<a className="nav-link" href="#servicos">Serviços</a>
</li>

<li className="nav-item">
<a className="nav-link" href="#sobre">Sobre</a>
</li>

<li className="nav-item">
<a className="nav-link" href="#contato">Contato</a>
</li>

</ul>

<a 
className="btn btn-primary btn-destaque"
href="#preatendimento"
>
Agendar consulta
</a>

</div>

</div>

</nav>

);

}

// ================= HERO =================

function Hero() {

return (

<section id="inicio" className="hero-section d-flex align-items-center py-5">

<div className="container">

<div className="row align-items-center">

<div className="col-md-6 fade-in">

<h1 className="display-5 fw-bold">
Cuide do seu sorriso com profissionais especializados
</h1>

<p className="lead mt-3">
Na Clínica Sorriso Saudável oferecemos atendimento humanizado,
tecnologia moderna e foco total no bem-estar dos nossos pacientes.
</p>

<a href="#preatendimento" className="btn btn-primary btn-lg mt-3">
Solicitar atendimento
</a>

</div>

<div className="col-md-6 text-center fade-in">

<img
src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5"
className="img-fluid rounded shadow hero-img"
alt="Atendimento odontológico"
/>

</div>

</div>

</div>

</section>

);

}

// ================= CARD SERVIÇO =================

function CardServico(props) {

return (

<div className="col-md-6 col-lg-3 fade-in">

<div className="card h-100 shadow-sm border-0">

<div className="card-body text-center">

<i className={props.icone + " fs-1 text-primary"}></i>

<h5 className="card-title mt-3 fw-bold">
{props.titulo}
</h5>

<p className="card-text text-muted">
{props.descricao}
</p>

</div>

</div>

</div>

);

}

// ================= SERVIÇOS =================

function Servicos() {

const lista = [

{
icone: "bi bi-emoji-smile",
titulo: "Limpeza Dental",
descricao: "Remoção de placas bacterianas e prevenção."
},

{
icone: "bi bi-shield-plus",
titulo: "Restauração Dentária",
descricao: "Recuperação da estrutura do dente."
},

{
icone: "bi bi-braces",
titulo: "Ortodontia",
descricao: "Correção do alinhamento dos dentes."
},

{
icone: "bi bi-stars",
titulo: "Clareamento Dental",
descricao: "Procedimentos seguros para clareamento."
}

];

return (

<section id="servicos" className="py-5 bg-light">

<div className="container">

<div className="text-center mb-5 fade-in">

<h2>Nossos Serviços</h2>

<p className="text-muted">
Tratamentos odontológicos realizados com segurança.
</p>

</div>

<div className="row g-4">

{lista.map((item, index) => (

<CardServico
key={index}
icone={item.icone}
titulo={item.titulo}
descricao={item.descricao}
/>

))}

</div>

</div>

</section>

);

}

// ================= SOBRE =================

function Sobre() {

return (

<section id="sobre" className="py-5">

<div className="container">

<div className="row align-items-center">

<div className="col-md-6 fade-in">

<img
src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe"
className="img-fluid rounded shadow hero-img"
alt="Sorriso bonito"
/>

</div>

<div className="col-md-6 fade-in">

<h2>Sobre a Clínica</h2>

<p>
A Clínica Sorriso Saudável foi criada com o objetivo
de oferecer atendimento odontológico de qualidade.
</p>

<p>
Nosso compromisso é proporcionar um ambiente acolhedor
e tratamentos modernos para garantir a saúde bucal.
</p>

</div>

</div>

</div>

</section>

);

}

// ================= CONTATO =================

function Contato() {

return (

<section id="contato" className="py-5 bg-light">

<div className="container">

<h2 className="text-center mb-4 fade-in">
Contato
</h2>

<div className="row text-center">

<div className="col-md-4 fade-in">

<i className="bi bi-telephone fs-2 text-primary"></i>

<p className="mt-2">
(62) 99999-9999
</p>

</div>

<div className="col-md-4 fade-in">

<i className="bi bi-geo-alt fs-2 text-primary"></i>

<p className="mt-2">
Av. Exemplo, 123
</p>

</div>

<div className="col-md-4 fade-in">

<i className="bi bi-clock fs-2 text-primary"></i>

<p className="mt-2">
Seg - Sex 08h às 18h
</p>

</div>

</div>

</div>

</section>

);

}

// ================= PRÉ ATENDIMENTO =================

function PreAtendimento() {

return (

<section id="preatendimento" className="py-5">

<div className="container">

<div className="row justify-content-center">

<div className="col-lg-6 fade-in">

<h2 className="text-center mb-4">
Pré-Atendimento
</h2>

<form>

<div className="mb-3">
<label className="form-label">
Nome (opcional)
</label>
<input type="text" className="form-control"/>
</div>

<div className="mb-3">
<label className="form-label">
Telefone ou Email
</label>
<input type="text" className="form-control" required/>
</div>

<div className="mb-3">
<label className="form-label">
Descreva o que você está sentindo
</label>
<textarea className="form-control" rows="4" required></textarea>
</div>

<button type="submit" className="btn btn-primary w-100">
Enviar informações
</button>

</form>

</div>

</div>

</div>

</section>

);

}

// ================= FOOTER =================

function Footer() {

return (

<footer className="bg-dark text-white text-center py-4">

<p className="mb-0">
© 2026 Clínica Sorriso Saudável
</p>

<p className="small text-muted mt-2">
Todos os direitos reservados
</p>

</footer>

);

}

// ================= APP =================

function App() {

React.useEffect(() => {

const elementos = document.querySelectorAll(".fade-in");

function mostrarElementos() {

const alturaTela = window.innerHeight;

elementos.forEach(elemento => {

const posicao = elemento.getBoundingClientRect().top;

if (posicao < alturaTela - 100) {

elemento.classList.add("show");

}

});

}

window.addEventListener("scroll", mostrarElementos);

mostrarElementos();

}, []);

return (

<div>

<Navbar />
<Hero />
<Servicos />
<Sobre />
<Contato />
<PreAtendimento />
<Footer />

</div>

);

}

// ================= RENDER =================

const root =
ReactDOM.createRoot(
document.getElementById("app")
);

root.render(<App />);