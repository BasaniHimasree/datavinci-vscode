import {Component} from 'react'
import './index.css'

const data = {
  fruits: ['Apple', 'Banana', 'Mango', 'Muskmelon'],
  vegetables: ['Carrot', 'Potato', 'Beetroot', 'Tomato'],
}

class NestedCheckBox extends Component {
  state = {
    checkedItems: {
      fruits: [],
      vegetables: [],
    },
  }

  // refs
  fruitsCheckbox = null

  vegetablesCheckbox = null

  selectAllCheckbox = null

  componentDidUpdate() {
    const {checkedItems} = this.state

    // Fruits indeterminate
    if (this.fruitsCheckbox) {
      this.fruitsCheckbox.indeterminate =
        checkedItems.fruits.length > 0 &&
        checkedItems.fruits.length < data.fruits.length
    }

    // Vegetables indeterminate
    if (this.vegetablesCheckbox) {
      this.vegetablesCheckbox.indeterminate =
        checkedItems.vegetables.length > 0 &&
        checkedItems.vegetables.length < data.vegetables.length
    }

    // Select All indeterminate → only when full groups selected, but not all groups
    if (this.selectAllCheckbox) {
      const fruitsSelected = checkedItems.fruits.length === data.fruits.length
      const vegetablesSelected =
        checkedItems.vegetables.length === data.vegetables.length

      this.selectAllCheckbox.indeterminate =
        (fruitsSelected || vegetablesSelected) &&
        !(fruitsSelected && vegetablesSelected)
    }
  }

  handleSelectAll = event => {
    if (event.target.checked) {
      this.setState({
        checkedItems: {
          fruits: [...data.fruits],
          vegetables: [...data.vegetables],
        },
      })
    } else {
      this.setState({checkedItems: {fruits: [], vegetables: []}})
    }
  }

  handleGroupChange = (group, e) => {
    if (e.target.checked) {
      this.setState(prevState => ({
        checkedItems: {
          ...prevState.checkedItems,
          [group]: [...data[group]],
        },
      }))
    } else {
      this.setState(prevState => ({
        checkedItems: {
          ...prevState.checkedItems,
          [group]: [],
        },
      }))
    }
  }

  handleItemChange = (group, item, e) => {
    this.setState(prevState => {
      const newGroup = e.target.checked
        ? [...prevState.checkedItems[group], item]
        : prevState.checkedItems[group].filter(i => i !== item)

      return {
        checkedItems: {
          ...prevState.checkedItems,
          [group]: newGroup,
        },
      }
    })
  }

  render() {
    const {checkedItems} = this.state

    const isAllSelected =
      checkedItems.fruits.length === data.fruits.length &&
      checkedItems.vegetables.length === data.vegetables.length

    return (
      <div className="container">
        <h1 className="heading">Nested Checkbox</h1>
        <div>
          <div>
            {/* Select All */}
            <label className="paragraph">
              <input
                type="checkbox"
                checked={isAllSelected}
                ref={el => {
                  this.selectAllCheckbox = el
                }}
                onChange={this.handleSelectAll}
                className="checkbox"
              />
              Select All
            </label>

            <div>
              {/* Fruits */}
              <div>
                <label className="paragraph">
                  <input
                    type="checkbox"
                    className="checkbox"
                    checked={checkedItems.fruits.length === data.fruits.length}
                    ref={el => {
                      this.fruitsCheckbox = el
                    }}
                    onChange={e => this.handleGroupChange('fruits', e)}
                  />
                  Fruits
                </label>
                <div style={{marginLeft: '20px'}}>
                  {data.fruits.map(fruit => (
                    <label
                      key={fruit}
                      style={{display: 'block'}}
                      className="paragraph"
                    >
                      <input
                        type="checkbox"
                        className="checkbox"
                        checked={checkedItems.fruits.includes(fruit)}
                        onChange={e =>
                          this.handleItemChange('fruits', fruit, e)
                        }
                      />
                      {fruit}
                    </label>
                  ))}
                </div>
              </div>

              {/* Vegetables */}
              <div style={{marginTop: '10px'}}>
                <label className="paragraph">
                  <input
                    type="checkbox"
                    className="checkbox"
                    checked={
                      checkedItems.vegetables.length === data.vegetables.length
                    }
                    ref={el => {
                      this.vegetablesCheckbox = el
                    }}
                    onChange={e => this.handleGroupChange('vegetables', e)}
                  />
                  Vegetables
                </label>
                <div style={{marginLeft: '20px'}}>
                  {data.vegetables.map(veg => (
                    <label
                      key={veg}
                      style={{display: 'block'}}
                      className="paragraph"
                    >
                      <input
                        type="checkbox"
                        className="checkbox"
                        checked={checkedItems.vegetables.includes(veg)}
                        onChange={e =>
                          this.handleItemChange('vegetables', veg, e)
                        }
                      />
                      {veg}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default NestedCheckBox
