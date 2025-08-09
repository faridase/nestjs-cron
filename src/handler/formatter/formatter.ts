/* eslint-disable prettier/prettier */
export const normalisasiNomorHP = function(phone) {
    phone = String(phone).trim();
    if (phone.startsWith('+62')) {
        phone = '0' + phone.slice(3);
    } else if (phone.startsWith('62')) {
        phone = '0' + phone.slice(2);
    }
    return phone.replace(/[- .]/g, '');
}

export const denormalisasiNomorHP = function(phone) {
    phone = String(phone).trim();
    if (phone.startsWith('08')) {
        phone = '628' + phone.slice(2);
    }
    return phone.replace(/[- .+]/g, '');
}

