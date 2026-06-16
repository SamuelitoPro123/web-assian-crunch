export default function Privacy() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-3xl prose prose-invert prose-p:text-white/70 prose-headings:text-white prose-a:text-primary">
        <h1 className="font-display text-4xl font-bold mb-8">Aviso de Privacidad</h1>
        <p className="text-sm text-white/50 mb-8">Última actualización: Agosto 2026</p>
        
        <h2>1. Recopilación de Información</h2>
        <p>Asian Crunch recopila información personal como nombre, dirección de correo electrónico, dirección de envío y número de teléfono cuando usted realiza una compra o se suscribe a nuestros servicios.</p>

        <h2>2. Uso de la Información</h2>
        <p>Utilizamos su información para:</p>
        <ul>
          <li>Procesar y entregar sus pedidos.</li>
          <li>Comunicarnos con usted sobre el estado de su compra.</li>
          <li>Enviar promociones y novedades (solo si ha aceptado recibirlas).</li>
        </ul>

        <h2>3. Protección de Datos</h2>
        <p>Implementamos medidas de seguridad estándar de la industria para proteger su información contra acceso no autorizado. No vendemos ni compartimos sus datos personales con terceros para fines de marketing.</p>

        <h2>4. Cookies</h2>
        <p>Utilizamos cookies para mejorar su experiencia en nuestro sitio web, recordando sus preferencias y manteniendo los artículos en su carrito de compras.</p>
      </div>
    </div>
  );
}
