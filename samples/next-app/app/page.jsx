"use client";

export default function Page() {
  return (
    <tui-page>
      <tui-main>
        <tui-container>
          <h1>Next.js sample</h1>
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
