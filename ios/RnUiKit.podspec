Pod::Spec.new do |s|
  s.name           = 'RnUiKit'
  s.version        = '0.1.0'
  s.summary        = 'Cross-platform React Native UI kit with iOS-like components'
  s.description    = 'Expo module providing shared UI components (Alert and more) for React Native / Expo apps'
  s.author         = 'mertgulcann'
  s.homepage       = 'https://github.com/M-rt4/rn-ui-kit'
  s.platforms      = {
    :ios => '16.4',
    :tvos => '16.4'
  }
  s.source         = { git: 'https://github.com/M-rt4/rn-ui-kit.git' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift,hpp,cpp}"
end
