export function commifyNumber(number: number): string {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function localFormatterNumber(number: number, local: string = "en-US") {
    const formatter = new Intl.NumberFormat(local); // Specify the locale for comma separation
    return formatter.format(number);
}
