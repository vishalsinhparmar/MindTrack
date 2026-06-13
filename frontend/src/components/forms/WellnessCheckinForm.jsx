import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useCreateWellnessEntryMutation } from '../../redux/apiSlice';
import { addEntry } from '../../redux/wellnessSlice';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Label from '../ui/Label';
import Loader from '../ui/Loader';
import Textarea from '../ui/Textarea';

const WellnessCheckinForm = ({ onSuccess }) => {
  const dispatch = useDispatch();
  const [createEntry, { isLoading }] = useCreateWellnessEntryMutation();
  const [formError, setFormError] = React.useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      mood: '',
      stressLevel: '',
      sleepHours: '',
      studyHours: '',
      journal: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      setFormError('');
      const result = await createEntry(data).unwrap();
      dispatch(addEntry(result));
      reset();
      onSuccess?.();
    } catch (error) {
      setFormError(error.data?.message || 'Failed to create wellness entry');
    }
  };

  return (
    <Card className="shadow-sm">
      <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Daily Wellness Check-In</h2>
      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        Capture how today felt so your future dashboard has real patterns to work with.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <Label htmlFor="mood">Mood Score</Label>
            <Input
              id="mood"
              type="number"
              min="1"
              max="10"
              placeholder="1-10"
              error={errors.mood}
              {...register('mood', {
                valueAsNumber: true,
                required: 'Mood is required',
                min: { value: 1, message: 'Mood must be at least 1' },
                max: { value: 10, message: 'Mood cannot be more than 10' },
              })}
            />
            {errors.mood && <p className="mt-1 text-sm text-red-600">{errors.mood.message}</p>}
          </div>

          <div>
            <Label htmlFor="stressLevel">Stress Score</Label>
            <Input
              id="stressLevel"
              type="number"
              min="1"
              max="10"
              placeholder="1-10"
              error={errors.stressLevel}
              {...register('stressLevel', {
                valueAsNumber: true,
                required: 'Stress level is required',
                min: { value: 1, message: 'Stress level must be at least 1' },
                max: { value: 10, message: 'Stress level cannot be more than 10' },
              })}
            />
            {errors.stressLevel && <p className="mt-1 text-sm text-red-600">{errors.stressLevel.message}</p>}
          </div>

          <div>
            <Label htmlFor="sleepHours">Sleep Hours</Label>
            <Input
              id="sleepHours"
              type="number"
              min="0"
              max="24"
              step="0.5"
              placeholder="7"
              error={errors.sleepHours}
              {...register('sleepHours', {
                valueAsNumber: true,
                required: 'Sleep hours is required',
                min: { value: 0, message: 'Sleep hours cannot be negative' },
                max: { value: 24, message: 'Sleep hours cannot be more than 24' },
              })}
            />
            {errors.sleepHours && <p className="mt-1 text-sm text-red-600">{errors.sleepHours.message}</p>}
          </div>

          <div>
            <Label htmlFor="studyHours">Study Hours</Label>
            <Input
              id="studyHours"
              type="number"
              min="0"
              max="24"
              step="0.5"
              placeholder="8"
              error={errors.studyHours}
              {...register('studyHours', {
                valueAsNumber: true,
                required: 'Study hours is required',
                min: { value: 0, message: 'Study hours cannot be negative' },
                max: { value: 24, message: 'Study hours cannot be more than 24' },
              })}
            />
            {errors.studyHours && <p className="mt-1 text-sm text-red-600">{errors.studyHours.message}</p>}
          </div>
        </div>

        <div>
          <Label htmlFor="journal">Journal Entry</Label>
          <Textarea
            id="journal"
            rows="5"
            placeholder="Today I struggled with Physics and feel nervous about my upcoming exam."
            error={errors.journal}
            {...register('journal', {
              required: 'Journal entry is required',
              maxLength: {
                value: 2000,
                message: 'Journal entry cannot be more than 2000 characters',
              },
            })}
          />
          {errors.journal && <p className="mt-1 text-sm text-red-600">{errors.journal.message}</p>}
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? <Loader size="sm" /> : 'Submit Check-In'}
        </Button>

        {formError && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300">
            {formError}
          </p>
        )}
      </form>
    </Card>
  );
};

export default WellnessCheckinForm;
