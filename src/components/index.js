import CodeEditor from './code-editor/index.vue'
import SettingPanel from './setting-panel/index.vue'
import SvgIcon from './svg-icon/index.vue'
import WidgetForm from './widget-form/index.vue'
import WidgetFormItem from './widget-form-item/index.vue'
import WidgetPanel from './widget-panel/index.vue'
import Designer from './designer/index.vue'
import DetailForm from './detail-form/index.vue'
import RenderForm from './render-form/index.vue'
import ImageViewer from './image-viewer/index.vue'

const components = [
  { name: 'CodeEditor', component: CodeEditor },
  { name: 'EpFormMaking', component: Designer },
  { name: 'DetailForm', component: DetailForm },
  { name: 'ImageViewer', component: ImageViewer },
  { name: 'RenderForm', component: RenderForm },
  { name: 'SettingPanel', component: SettingPanel },
  { name: 'SvgIcon', component: SvgIcon },
  { name: 'WidgetForm', component: WidgetForm },
  { name: 'WidgetFormItem', component: WidgetFormItem },
  { name: 'WidgetPanel', component: WidgetPanel }
]

export default App => {
  components.forEach((m) => {
    App.component(m.name, m.component)
  })
}

export { RenderForm, DetailForm, ImageViewer }
