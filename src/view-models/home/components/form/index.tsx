import { useFormModel } from './form.model'
import { FormView } from './form.view'

export function Form({ onSubmit }: Parameters<typeof useFormModel>[0]) {
  const props = useFormModel({ onSubmit })

  return <FormView {...props} />
}
