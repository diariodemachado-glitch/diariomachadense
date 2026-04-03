import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="metallic-dark mt-12">
    <div className="container py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-serif font-bold text-primary-foreground mb-3">
            Diário Machadense
          </h3>
          <p className="text-sm text-primary-foreground/60 font-body leading-relaxed">
            O portal de notícias de Machado e região. Informação de qualidade para o sul de Minas Gerais.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-primary-foreground/80 uppercase tracking-wider mb-3 font-body">
            Seções
          </h4>
          <ul className="space-y-2">
          {[{ label: "Machado", cat: "local" }, { label: "Região", cat: "regiao" }, { label: "Minas Gerais", cat: "minas_gerais" }, { label: "Brasil", cat: "brasil" }, { label: "Mundo", cat: "mundo" }, { label: "Esporte", cat: "esporte" }].map((s) => (
            <li key={s.cat}>
              <Link
                to={`/?categoria=${s.cat}`}
                className="text-sm text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors font-body"
              >
                {s.label}
              </Link>
            </li>
          ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-primary-foreground/80 uppercase tracking-wider mb-3 font-body">
            Contato
          </h4>
          <p className="text-sm text-primary-foreground/50 font-body">
            contato@diariomachadense.com.br
          </p>
          <p className="text-sm text-primary-foreground/50 font-body mt-1">
            Machado, Minas Gerais
          </p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center">
        <p className="text-xs text-primary-foreground/40 font-body">
          © {new Date().getFullYear()} Diário Machadense. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
