using System;
using System.Drawing;
using System.Windows.Forms;

namespace CoreRecoveryCalculator
{
    public partial class MainForm : Form
    {
        private Label drilledLabel;
        private TextBox drilledTextBox;
        private Label recoveredLabel;
        private TextBox recoveredTextBox;
        private Button calculateButton;
        private Label resultLabel;
        private Label titleLabel;

        public MainForm()
        {
            InitializeComponent();
        }

        private void InitializeComponent()
        {
            // Set form properties
            this.Text = "Core Recovery Calculator";
            this.Size = new Size(400, 300);
            this.StartPosition = FormStartPosition.CenterScreen;
            this.FormBorderStyle = FormBorderStyle.FixedSingle;
            this.MaximizeBox = false;
            this.MinimizeBox = false;
            this.BackColor = Color.White;

            // Create title label
            titleLabel = new Label();
            titleLabel.Text = "Core Recovery Calculator";
            titleLabel.Font = new Font("Segoe UI", 16, FontStyle.Bold);
            titleLabel.ForeColor = Color.DarkBlue;
            titleLabel.AutoSize = true;
            titleLabel.Location = new Point(20, 20);

            // Create drilled interval length label
            drilledLabel = new Label();
            drilledLabel.Text = "Drilled Interval Length (meters):";
            drilledLabel.Font = new Font("Segoe UI", 10);
            drilledLabel.Location = new Point(20, 70);
            drilledLabel.AutoSize = true;

            // Create drilled interval length textbox
            drilledTextBox = new TextBox();
            drilledTextBox.Location = new Point(20, 95);
            drilledTextBox.Size = new Size(200, 25);
            drilledTextBox.Font = new Font("Segoe UI", 10);

            // Create recovered core length label
            recoveredLabel = new Label();
            recoveredLabel.Text = "Recovered Core Length (meters):";
            recoveredLabel.Font = new Font("Segoe UI", 10);
            recoveredLabel.Location = new Point(20, 140);
            recoveredLabel.AutoSize = true;

            // Create recovered core length textbox
            recoveredTextBox = new TextBox();
            recoveredTextBox.Location = new Point(20, 165);
            recoveredTextBox.Size = new Size(200, 25);
            recoveredTextBox.Font = new Font("Segoe UI", 10);

            // Create calculate button
            calculateButton = new Button();
            calculateButton.Text = "Calculate";
            calculateButton.Location = new Point(20, 210);
            calculateButton.Size = new Size(100, 35);
            calculateButton.Font = new Font("Segoe UI", 10, FontStyle.Bold);
            calculateButton.BackColor = Color.LightBlue;
            calculateButton.FlatStyle = FlatStyle.Flat;
            calculateButton.Click += CalculateButton_Click;

            // Create result label
            resultLabel = new Label();
            resultLabel.Text = "Core Recovery: -- %";
            resultLabel.Font = new Font("Segoe UI", 12, FontStyle.Bold);
            resultLabel.ForeColor = Color.DarkGreen;
            resultLabel.Location = new Point(20, 260);
            resultLabel.AutoSize = true;

            // Add controls to form
            this.Controls.Add(titleLabel);
            this.Controls.Add(drilledLabel);
            this.Controls.Add(drilledTextBox);
            this.Controls.Add(recoveredLabel);
            this.Controls.Add(recoveredTextBox);
            this.Controls.Add(calculateButton);
            this.Controls.Add(resultLabel);
        }

        /// <summary>
        /// Event handler for the Calculate button click
        /// </summary>
        private void CalculateButton_Click(object? sender, EventArgs e)
        {
            try
            {
                // Parse input values
                if (!double.TryParse(drilledTextBox.Text, out double drilledLength) || 
                    !double.TryParse(recoveredTextBox.Text, out double recoveredLength))
                {
                    MessageBox.Show("Please enter valid numeric values for both fields.", 
                        "Invalid Input", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }

                // Validate input values
                if (drilledLength <= 0)
                {
                    MessageBox.Show("Drilled interval length must be greater than zero.", 
                        "Invalid Input", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }

                if (recoveredLength < 0)
                {
                    MessageBox.Show("Recovered core length cannot be negative.", 
                        "Invalid Input", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                    return;
                }

                // Calculate core recovery percentage
                double recoveryPercentage = (recoveredLength / drilledLength) * 100;

                // Round to 2 decimal places
                recoveryPercentage = Math.Round(recoveryPercentage, 2);

                // Display the result
                resultLabel.Text = $"Core Recovery: {recoveryPercentage} %";
                resultLabel.ForeColor = Color.DarkGreen;
            }
            catch (Exception ex)
            {
                // Handle any unexpected errors
                MessageBox.Show($"An error occurred: {ex.Message}", 
                    "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        /// <summary>
        /// Main entry point for the application
        /// </summary>
        [STAThread]
        static void Main()
        {
            ApplicationConfiguration.Initialize();
            Application.Run(new MainForm());
        }
    }
}