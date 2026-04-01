function normalizeText(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value).trim().toLowerCase();
}

export function normalizeService(service: unknown): string {
  const value = normalizeText(service);

  if (!value) return 'otros';


  if (value.includes('tarjeta') || value.includes('card')) return 'tarjetas';

  if (
    value.includes('seguro') ||
    value.includes('insurance')
  ) return 'seguros';

  if (
    value.includes('prestamo') ||
    value.includes('préstamo') ||
    value.includes('loan')
  ) return 'prestamos';

  if (
    value.includes('credito') ||
    value.includes('crédito') ||
    value.includes('credit')
  ) return 'creditos';

  return 'otros';
}
function firstNonEmpty(...values: unknown[]) {
  for (const value of values) {
    if (value !== null && value !== undefined && String(value).trim() !== '') {
      return String(value).trim();
    }
  }
  return '';
}

export function normalizeApplication(item: any) {
  const fullName = firstNonEmpty(
    item.fullName,
    item.full_name,
    item.name,
    item.nombre,
    'Sin nombre',
  );

  const email = firstNonEmpty(
    item.email,
    '',
  );

  const phone = firstNonEmpty(
    item.phone,
    item.telephone,
    item.telefono,
    '',
  );

  const serviceInterest = firstNonEmpty(
    item.interestedService,
    item.interested_service,
    item.intendedService,
    item.intended_service,
    item.service,
    item.serviceType,
    item.service_type,
    item.interest,
    item.product,
    item.category,
    'No especificado',
  );

  return {
    external_id: firstNonEmpty(
      item.applicationId,
      item.id,
      item.external_id,
      '',
    ),
    full_name: fullName,
    email: email.toLowerCase(),
    phone,
    service_interest: serviceInterest,
    normalized_service: normalizeService(serviceInterest),
  };
}