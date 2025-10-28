import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'usdToArs'
})
export class UsdToArsPipe implements PipeTransform {

  private readonly rate = 1490;  

  transform(value: number | string, rateOverride?: number): string {
    const val = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(val)) {
      return '—';
    }
    const rate = rateOverride ?? this.rate;
    const converted = val * rate;
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 2 }).format(converted);
  }

}
