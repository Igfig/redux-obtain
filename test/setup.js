import { configure } from "enzyme"
import Adapter from "enzyme-adapter-react-16"
import { jest } from "@jest/globals"


configure({ adapter: new Adapter() })

global.fetch = jest.fn()
