import { useState, useCallback } from 'react';
import {
  BookingInquiryData,
  DogSize,
  prepareBookingSubmission,
} from '../data/booking';
import { SERVICE_OPTIONS } from '../data/services';

export type BookingErrors = Partial<Record<keyof BookingInquiryData, string>>;

const INITIAL_FORM: BookingInquiryData = {
  ownerName: '',
  phone: '',
  dogName: '',
  breed: '',
  size: 'Mažas',
  service: SERVICE_OPTIONS[0],
  preferredDate: '',
  notes: '',
};

export function useBookingInquiry() {
  const [formData, setFormData] = useState<BookingInquiryData>(INITIAL_FORM);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [summaryText, setSummaryText] = useState<string | null>(null);
  const [isWeekendDate, setIsWeekendDate] = useState(false);

  const updateField = useCallback(
    <K extends keyof BookingInquiryData>(field: K, value: BookingInquiryData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });

      if (field === 'preferredDate' && typeof value === 'string') {
        if (!value) {
          setIsWeekendDate(false);
        } else {
          const parsed = new Date(`${value}T12:00:00`);
          const day = parsed.getDay();
          setIsWeekendDate(day === 0 || day === 6);
        }
      }
    },
    []
  );

  const prefillService = useCallback((serviceTitle: string) => {
    setFormData((prev) => ({ ...prev, service: serviceTitle }));
    setSummaryText(null);
  }, []);

  const prefillBreed = useCallback((breedName: string) => {
    setFormData((prev) => ({ ...prev, breed: breedName }));
    setSummaryText(null);
  }, []);

  const setSize = useCallback((size: DogSize) => {
    updateField('size', size);
  }, [updateField]);

  const validate = useCallback((): boolean => {
    const nextErrors: BookingErrors = {};

    if (formData.ownerName.trim().length < 2) {
      nextErrors.ownerName = 'Įrašykite savo vardą.';
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      nextErrors.phone = 'Įrašykite galiojantį telefono numerį (pvz., +370 600 00000).';
    }

    if (formData.breed.trim().length < 2) {
      nextErrors.breed = 'Nurodykite šuns veislę arba pažymėkite „Mišrūnas“.';
    }

    if (!formData.service) {
      nextErrors.service = 'Pasirinkite norimą paslaugą.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async () => {
    if (!validate()) return false;
    const result = await prepareBookingSubmission(formData);
    setSummaryText(result.summary);
    return true;
  }, [formData, validate]);

  const editInquiry = useCallback(() => {
    setSummaryText(null);
  }, []);

  return {
    formData,
    errors,
    summaryText,
    isWeekendDate,
    updateField,
    setSize,
    prefillService,
    prefillBreed,
    handleSubmit,
    editInquiry,
  };
}
