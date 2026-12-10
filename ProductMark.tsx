export function ProductMark({subtitle}:{subtitle?:string}={}){
  return <a className="product-mark" href="/" aria-label="PhenoDesk">
    <svg width="32" height="40" viewBox="0 0 32 40" aria-hidden="true">
      <path d="M27 3C5 5 0 18 9 29C23 34 32 18 27 3Z" fill="#28624b"/>
      <path d="M7 38L25 7M15 25L8 17M20 16L27 14" stroke="#e5edda" fill="none" strokeWidth="1.4"/>
    </svg>
    <span>PhenoDesk{subtitle&&<small>{subtitle}</small>}</span>
  </a>;
}
