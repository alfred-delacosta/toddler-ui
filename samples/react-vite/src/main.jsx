import React from "react";
import { createRoot } from "react-dom/client";
import "toddler-ui/css";
import "toddler-ui";

function App() {
  return (
    <tui-page>
      <tui-main>
        <tui-container>
          <h1>React sample</h1>
          <tui-stack>
            <tui-button color="sky" icon="save">Save</tui-button>
            <tui-text-field label="Name" name="name"></tui-text-field>
          </tui-stack>
        </tui-container>
      </tui-main>
      <tui-footer></tui-footer>
    </tui-page>
  );
}

createRoot(document.getElementById("root")).render(<App />);
