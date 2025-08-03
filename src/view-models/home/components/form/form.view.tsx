import { Search } from 'lucide-react-native'
import { TextInput, TouchableOpacity, View } from 'react-native'
import colors from 'tailwindcss/colors'
import type { useFormModel } from './form.model'

export function FormView({
  value,
  setValue,
  handleSubmit,
  textInputRef,
}: ReturnType<typeof useFormModel>) {
  return (
    <View className="mt-6 flex-row items-center gap-2">
      <TextInput
        autoCapitalize="none"
        className="h-14 flex-1 rounded-md border border-zinc-700 bg-zinc-800 px-4 text-lg text-zinc-100"
        cursorColor={colors.sky[500]}
        onChangeText={setValue}
        onSubmitEditing={handleSubmit}
        placeholder="Digite um username"
        placeholderTextColor={colors.zinc[500]}
        ref={textInputRef}
        returnKeyType="search"
        selectionColor={colors.sky[500]}
        value={value}
      />

      <TouchableOpacity
        accessibilityLabel="Buscar"
        activeOpacity={0.7}
        className="size-14 items-center justify-center rounded-md bg-sky-500"
        onPress={handleSubmit}
      >
        <Search color={colors.zinc[900]} size={20} />
      </TouchableOpacity>
    </View>
  )
}
